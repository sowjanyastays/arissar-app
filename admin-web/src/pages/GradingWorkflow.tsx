import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { gradingApi } from '@/services/api';
import { GradingWorkflow, GradeInput } from '@/types';
import './GradingWorkflow.css';

export default function GradingWorkflowPage() {
  const queryClient = useQueryClient();
  const [selectedWorkflow, setSelectedWorkflow] = useState<GradingWorkflow | null>(null);
  const [grades, setGrades] = useState<GradeInput>({});
  const [notes, setNotes] = useState('');
  const [approving, setApproving] = useState(true);

  const { data: workflows = [], isLoading } = useQuery({
    queryKey: ['pending-grading'],
    queryFn: () => gradingApi.getPendingGrading(),
  });

  const approveMutation = useMutation({
    mutationFn: ({ workflowId, approved, grades, notes }: {
      workflowId: number;
      approved: boolean;
      grades?: GradeInput;
      notes?: string;
    }) => gradingApi.approveGrading(workflowId, { approved, grades, notes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-grading'] });
      setSelectedWorkflow(null);
      setGrades({});
      setNotes('');
    },
  });

  const handleSubmit = () => {
    if (!selectedWorkflow) return;

    if (!approving && !notes.trim()) {
      alert('Notes are required for rejection');
      return;
    }

    approveMutation.mutate({
      workflowId: selectedWorkflow.id,
      approved: approving,
      grades: approving ? grades : undefined,
      notes: notes || undefined,
    });
  };

  return (
    <div className="grading-workflow">
      <div className="page-header">
        <div>
          <h1>Grading Workflow</h1>
          <p>Review and approve grading submissions</p>
        </div>
      </div>

      {isLoading ? (
        <div className="loading">Loading workflows...</div>
      ) : workflows.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <h3>No Pending Grading</h3>
          <p>All grading workflows have been processed</p>
        </div>
      ) : (
        <div className="workflows-list">
          {workflows.map((workflow) => (
            <div key={workflow.id} className="workflow-card">
              <div className="workflow-header">
                <div>
                  <h3>{workflow.entity_type} Entity</h3>
                  <p className="entity-info">ID: {workflow.entity_id}</p>
                </div>
                <span className="status-badge">{workflow.status.replace(/_/g, ' ')}</span>
              </div>

              <div className="workflow-details">
                <div className="detail-item">
                  <label>Current Level:</label>
                  <span>{workflow.current_level}</span>
                </div>
                {workflow.grade_sia && (
                  <div className="grades-preview">
                    <h4>Current Grades:</h4>
                    <div className="grades-grid">
                      {workflow.grade_sia && <span>SIA: {workflow.grade_sia}</span>}
                      {workflow.grade_sid && <span>SID: {workflow.grade_sid}</span>}
                      {workflow.grade_siu && <span>SIU: {workflow.grade_siu}</span>}
                      {workflow.grade_sir && <span>SIR: {workflow.grade_sir}</span>}
                      {workflow.grade_sii && <span>SII: {workflow.grade_sii}</span>}
                    </div>
                  </div>
                )}
              </div>

              <div className="workflow-actions">
                <button
                  className="review-button"
                  onClick={() => {
                    setSelectedWorkflow(workflow);
                    setGrades({
                      grade_sia: workflow.grade_sia || undefined,
                      grade_sid: workflow.grade_sid || undefined,
                      grade_siu: workflow.grade_siu || undefined,
                      grade_sir: workflow.grade_sir || undefined,
                      grade_sii: workflow.grade_sii || undefined,
                    });
                  }}
                >
                  Review & Grade
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedWorkflow && (
        <div className="modal-overlay" onClick={() => setSelectedWorkflow(null)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Grade Workflow</h2>
              <button className="close-button" onClick={() => setSelectedWorkflow(null)}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="grading-form">
                <div className="entity-info-section">
                  <h3>{selectedWorkflow.entity_type} Entity - ID: {selectedWorkflow.entity_id}</h3>
                  <p>Status: {selectedWorkflow.status.replace(/_/g, ' ')}</p>
                  <p>Current Level: {selectedWorkflow.current_level}</p>
                </div>

                <div className="action-toggle">
                  <button
                    className={approving ? 'active' : ''}
                    onClick={() => setApproving(true)}
                  >
                    Approve
                  </button>
                  <button
                    className={!approving ? 'active' : ''}
                    onClick={() => setApproving(false)}
                  >
                    Reject
                  </button>
                </div>

                {approving && (
                  <div className="grades-section">
                    <h4>Enter Grades (0-100)</h4>
                    <div className="grades-input-grid">
                      <div className="grade-input">
                        <label>SIA (Accountability)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={grades.grade_sia || ''}
                          onChange={(e) =>
                            setGrades({ ...grades, grade_sia: parseFloat(e.target.value) || undefined })
                          }
                          placeholder="0-100"
                        />
                      </div>
                      <div className="grade-input">
                        <label>SID (Disclosures)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={grades.grade_sid || ''}
                          onChange={(e) =>
                            setGrades({ ...grades, grade_sid: parseFloat(e.target.value) || undefined })
                          }
                          placeholder="0-100"
                        />
                      </div>
                      <div className="grade-input">
                        <label>SIU (Utilization)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={grades.grade_siu || ''}
                          onChange={(e) =>
                            setGrades({ ...grades, grade_siu: parseFloat(e.target.value) || undefined })
                          }
                          placeholder="0-100"
                        />
                      </div>
                      <div className="grade-input">
                        <label>SIR (Reporting)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={grades.grade_sir || ''}
                          onChange={(e) =>
                            setGrades({ ...grades, grade_sir: parseFloat(e.target.value) || undefined })
                          }
                          placeholder="0-100"
                        />
                      </div>
                      <div className="grade-input">
                        <label>SII (Impact)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={grades.grade_sii || ''}
                          onChange={(e) =>
                            setGrades({ ...grades, grade_sii: parseFloat(e.target.value) || undefined })
                          }
                          placeholder="0-100"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Notes {!approving && '(Required for rejection)'}</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes about this grading decision..."
                    rows={4}
                  />
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setSelectedWorkflow(null)}>
                Cancel
              </button>
              <button
                className={approving ? 'approve-button' : 'reject-button'}
                onClick={handleSubmit}
                disabled={approveMutation.isPending}
              >
                {approveMutation.isPending
                  ? 'Submitting...'
                  : approving
                  ? 'Approve & Continue'
                  : 'Reject'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
