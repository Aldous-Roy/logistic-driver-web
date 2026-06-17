import React, { useState } from 'react';
import { X, MapPin, Phone, Clock, Box, FileText, Navigation, Camera, PenTool } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { StopStatus } from '../../utils/constants';
import { formatTime } from '../../utils/format';
import { useUploadPod } from '../../hooks/usePods';

export const StopDetail = ({ stop, isOpen, onClose, onAction, isUpdating }) => {
  const [failReason, setFailReason] = useState('');
  const [showFailInput, setShowFailInput] = useState(false);
  const [showPodInput, setShowPodInput] = useState(false);
  const [podImage, setPodImage] = useState(null);
  const [customerSignature, setCustomerSignature] = useState('');

  const { mutateAsync: uploadPod, isPending: isUploadingPod } = useUploadPod();

  if (!isOpen || !stop) return null;

  const resetState = () => {
    setShowFailInput(false);
    setShowPodInput(false);
    setFailReason('');
    setPodImage(null);
    setCustomerSignature('');
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleFailSubmit = () => {
    if (!failReason.trim()) return;
    onAction(stop, 'fail', failReason);
    resetState();
  };

  const handleCompleteSubmit = async () => {
    // If a POD image is selected or a signature is typed, upload it first
    if (podImage || customerSignature.trim()) {
      try {
        await uploadPod({
          deliveryId: stop.orderId,
          image: podImage,
          customerSignature: customerSignature.trim(),
        });
      } catch (err) {
        // Error toast is handled in useUploadPod hook, we abort completion if POD fails
        return; 
      }
    }
    
    // Once POD is uploaded (or if skipped), mark as complete
    onAction(stop, 'complete');
    resetState();
  };

  const isBusy = isUpdating || isUploadingPod;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={handleClose}
      />
      
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[var(--bg-dark)] border-l border-[var(--border-color)] shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)] glass">
          <div>
            <h2 className="text-lg font-bold">Stop {stop.sequenceNumber}</h2>
            <p className="text-sm text-[var(--text-muted)]">Order: {stop.orderId}</p>
          </div>
          <button onClick={handleClose} className="p-2 rounded-full hover:bg-[var(--bg-surface)]">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          
          <div className="flex justify-between items-center">
            <StatusBadge status={stop.status} />
            {stop.estimatedArrivalTime && (
              <span className="text-sm text-[var(--text-muted)] flex items-center gap-1">
                <Clock className="h-4 w-4" /> ETA: {formatTime(stop.estimatedArrivalTime)}
              </span>
            )}
          </div>

          <div className="card p-4 space-y-4">
            <div>
              <h3 className="text-sm font-medium text-[var(--text-muted)] mb-1">Customer</h3>
              <p className="font-semibold text-lg">{stop.customerName}</p>
              {stop.customerPhone && (
                <a href={`tel:${stop.customerPhone}`} className="text-blue-400 flex items-center gap-2 mt-1 text-sm hover:underline">
                  <Phone className="h-4 w-4" /> {stop.customerPhone}
                </a>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-[var(--text-muted)] mb-1">Address</h3>
              <p className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <span>{stop.deliveryAddress}</span>
              </p>
            </div>
            
            {stop.latitude && stop.longitude && (
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${stop.latitude},${stop.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary w-full flex items-center justify-center gap-2 mt-2"
              >
                <Navigation className="h-4 w-4" /> Navigate
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="card p-3">
              <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1 text-sm">
                <Clock className="h-4 w-4" /> Window
              </div>
              <p className="text-sm font-medium">
                {stop.timeWindowStart ? `${formatTime(stop.timeWindowStart)} - ${formatTime(stop.timeWindowEnd)}` : 'Any time'}
              </p>
            </div>
            <div className="card p-3">
              <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1 text-sm">
                <Box className="h-4 w-4" /> Package
              </div>
              <p className="text-sm font-medium">
                {stop.packageWeightKg || '-'} kg • {stop.packageVolumeCbms || '-'} m³
              </p>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-sm font-medium text-[var(--text-muted)] mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4" /> Requirements
            </h3>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>POD: <span className="font-semibold">{stop.requiredPodType ? stop.requiredPodType.replace('_', ' ') : 'None'}</span></li>
              <li>Service Time: {stop.serviceTimeMins || 0} mins</li>
            </ul>
          </div>
          
          {stop.status === StopStatus.FAILED && stop.failedReasonNotes && (
            <div className="card p-4 border-red-500/30 bg-red-500/5">
              <h3 className="text-sm font-medium text-red-400 mb-1">Failed Reason</h3>
              <p className="text-sm">{stop.failedReasonNotes}</p>
            </div>
          )}

        </div>

        {/* Action Footer */}
        <div className="p-4 border-t border-[var(--border-color)] bg-[var(--bg-surface)]">
          {showFailInput ? (
            <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
              <label className="block text-sm font-medium">Reason for failure</label>
              <textarea 
                className="input-field min-h-[80px]" 
                placeholder="E.g., Customer not available, Incorrect address..."
                value={failReason}
                onChange={(e) => setFailReason(e.target.value)}
                autoFocus
              />
              <div className="flex gap-2">
                <button onClick={() => setShowFailInput(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button 
                  onClick={handleFailSubmit} 
                  disabled={!failReason.trim() || isBusy}
                  className="btn btn-danger flex-1"
                >
                  Confirm Fail
                </button>
              </div>
            </div>
          ) : showPodInput ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="space-y-3">
                <label className="block text-sm font-medium flex items-center gap-2">
                  <Camera className="h-4 w-4 text-[var(--text-muted)]" /> Capture Photo (Optional)
                </label>
                <input 
                  type="file" 
                  accept="image/*" 
                  capture="environment"
                  onChange={(e) => setPodImage(e.target.files[0])}
                  className="block w-full text-sm text-[var(--text-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500/10 file:text-blue-400 hover:file:bg-blue-500/20 cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium flex items-center gap-2">
                  <PenTool className="h-4 w-4 text-[var(--text-muted)]" /> Customer Name / Signature
                </label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Type name here..."
                  value={customerSignature}
                  onChange={(e) => setCustomerSignature(e.target.value)}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowPodInput(false)} className="btn btn-secondary flex-1">Back</button>
                <button 
                  onClick={handleCompleteSubmit} 
                  disabled={isBusy}
                  className="btn btn-success flex-1"
                >
                  {isUploadingPod ? 'Uploading POD...' : isUpdating ? 'Completing...' : 'Submit & Complete'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {(stop.status === StopStatus.PENDING || stop.status === StopStatus.ROUTED) && (
                <button 
                  onClick={() => onAction(stop, 'start')} 
                  disabled={isBusy}
                  className="btn btn-primary w-full py-3 text-base"
                >
                  {isBusy ? 'Updating...' : 'Start Delivery'}
                </button>
              )}
              
              {stop.status === StopStatus.OUT_FOR_DELIVERY && (
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setShowFailInput(true);
                      setShowPodInput(false);
                    }} 
                    disabled={isBusy}
                    className="btn btn-danger flex-1 py-3"
                  >
                    Fail
                  </button>
                  <button 
                    onClick={() => {
                      setShowPodInput(true);
                      setShowFailInput(false);
                    }} 
                    disabled={isBusy}
                    className="btn btn-success flex-1 py-3 text-base"
                  >
                    Complete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
