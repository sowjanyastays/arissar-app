import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { documentVerificationApi } from '@/services/api';
import { DocumentVerification } from '@/types';
import './DocumentVerification.css';

export default function DocumentVerificationPage() {
  const queryClient = useQueryClient();
  const [selectedDoc, setSelectedDoc] = useState<DocumentVerification | null>(null);
  const [notes, setNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const { data: documents = [], isLoading } = useQuery({
    queryKey: ['pending-documents'],
    queryFn: () => documentVerificationApi.getPendingDocuments(),
  });

  const approveMutation = useMutation({
    mutationFn: ({ docId, notes }: { docId: number; notes?: string }) =>
      documentVerificationApi.approveDocument(docId, { notes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-documents'] });
      setSelectedDoc(null);
      setNotes('');
    },
  });

  const rejectMutation = useMutation({
    mutationFn: ({ docId, reason }: { docId: number; reason: string }) =>
      documentVerificationApi.rejectDocument(docId, { rejection_reason: reason }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-documents'] });
      setSelectedDoc(null);
      setRejectionReason('');
    },
  });

  const handleApprove = (docId: number) => {
    approveMutation.mutate({ docId, notes });
  };

  const handleReject = (docId: number) => {
    if (!rejectionReason.trim()) {
      alert('Rejection reason is required');
      return;
    }
    rejectMutation.mutate({ docId, reason: rejectionReason });
  };

  return (
    <div className="document-verification">
      <div className="page-header">
        <div>
          <h1>Document Verification</h1>
          <p>Review and verify submitted documents</p>
        </div>
      </div>

      {isLoading ? (
        <div className="loading">Loading documents...</div>
      ) : documents.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📄</span>
          <h3>No Pending Documents</h3>
          <p>All documents have been reviewed</p>
        </div>
      ) : (
        <div className="documents-list">
          {documents.map((doc) => (
            <div key={doc.id} className="document-card">
              <div className="document-header">
                <div>
                  <h3>{doc.document_type.replace(/_/g, ' ')}</h3>
                  <p className="entity-info">
                    {doc.entity_type} - ID: {doc.entity_id}
                  </p>
                </div>
                <span className="status-badge pending">Pending</span>
              </div>

              <div className="document-preview">
                <a
                  href={doc.document_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-document-link"
                >
                  📎 View Document
                </a>
              </div>

              <div className="document-actions">
                <button
                  className="view-button"
                  onClick={() => setSelectedDoc(doc)}
                >
                  Review
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedDoc && (
        <div className="modal-overlay" onClick={() => setSelectedDoc(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Review Document</h2>
              <button className="close-button" onClick={() => setSelectedDoc(null)}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="review-section">
                <h3>{selectedDoc.document_type.replace(/_/g, ' ')}</h3>
                <p>Entity: {selectedDoc.entity_type} (ID: {selectedDoc.entity_id})</p>
                <a
                  href={selectedDoc.document_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="document-link"
                >
                  Open Document in New Tab
                </a>

                <div className="form-group">
                  <label>Verification Notes (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any notes about this verification..."
                    rows={4}
                  />
                </div>

                <div className="form-group">
                  <label>Rejection Reason (Required if rejecting)</label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Provide a reason for rejection..."
                    rows={4}
                  />
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="reject-button"
                onClick={() => handleReject(selectedDoc.id)}
                disabled={rejectMutation.isPending}
              >
                {rejectMutation.isPending ? 'Rejecting...' : 'Reject'}
              </button>
              <button
                className="approve-button"
                onClick={() => handleApprove(selectedDoc.id)}
                disabled={approveMutation.isPending}
              >
                {approveMutation.isPending ? 'Approving...' : 'Approve'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
