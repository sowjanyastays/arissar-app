import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectApi } from '@/services/api';
import { ProjectVerification, ProjectImageType, ProjectVerificationUpdate } from '@/types';
import './ProjectVerification.css';

export default function ProjectVerificationPage() {
  const queryClient = useQueryClient();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['assigned-projects'],
    queryFn: () => projectApi.getAssignedProjects(),
  });

  return (
    <div className="project-verification">
      <div className="page-header">
        <div>
          <h1>Project Verification</h1>
          <p>Verify and rate assigned projects</p>
        </div>
      </div>

      {isLoading ? (
        <div className="loading">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🏗️</span>
          <h3>No Assigned Projects</h3>
          <p>No projects have been assigned to you</p>
        </div>
      ) : (
        <div className="projects-list">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <div>
                  <h3>Project {project.project_id}</h3>
                  <p className="entity-info">
                    {project.entity_type} - Entity ID: {project.entity_id}
                  </p>
                </div>
                <span className={`status-badge ${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
              </div>

              <div className="project-ratings">
                {project.overall_rating && (
                  <div className="overall-rating">
                    <span className="rating-label">Overall Rating:</span>
                    <span className="rating-value">{project.overall_rating.toFixed(1)} / 5.0</span>
                  </div>
                )}
                <div className="ratings-grid">
                  {project.office_rating && (
                    <div className="rating-item">
                      <span>🏢 Office: {project.office_rating}/5</span>
                    </div>
                  )}
                  {project.field_rating && (
                    <div className="rating-item">
                      <span>🌾 Field: {project.field_rating}/5</span>
                    </div>
                  )}
                  {project.materials_rating && (
                    <div className="rating-item">
                      <span>📦 Materials: {project.materials_rating}/5</span>
                    </div>
                  )}
                  {project.progress_rating && (
                    <div className="rating-item">
                      <span>📈 Progress: {project.progress_rating}/5</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="project-actions">
                <button
                  className="verify-button"
                  onClick={() => setSelectedProject(project.id)}
                >
                  {project.status === 'PENDING' ? 'Start Verification' : 'View Details'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProject && (
        <ProjectDetailModal
          projectId={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

function ProjectDetailModal({ projectId, onClose }: { projectId: number; onClose: () => void }) {
  const queryClient = useQueryClient();
  const [ratings, setRatings] = useState<ProjectVerificationUpdate>({});
  const [newNote, setNewNote] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [imageType, setImageType] = useState<ProjectImageType>(ProjectImageType.OFFICE);

  const { data: project, isLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => projectApi.getProject(projectId),
  });

  const ratingsMutation = useMutation({
    mutationFn: (data: ProjectVerificationUpdate) =>
      projectApi.submitProjectRatings(projectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
      queryClient.invalidateQueries({ queryKey: ['assigned-projects'] });
      alert('Ratings submitted successfully!');
    },
  });

  const noteMutation = useMutation({
    mutationFn: (content: string) =>
      projectApi.addReviewNote(projectId, { note_type: 'REVIEW', content }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
      setNewNote('');
    },
  });

  const imageMutation = useMutation({
    mutationFn: (data: { image_type: ProjectImageType; image_url: string }) =>
      projectApi.uploadProjectImage(projectId, {
        ...data,
        image_name: data.image_url.split('/').pop() || 'image',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
      setNewImageUrl('');
    },
  });

  const completeMutation = useMutation({
    mutationFn: () => projectApi.completeProjectVerification(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assigned-projects'] });
      alert('Project verification completed!');
      onClose();
    },
  });

  const handleSubmitRatings = () => {
    ratingsMutation.mutate(ratings);
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      noteMutation.mutate(newNote);
    }
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      imageMutation.mutate({ image_type: imageType, image_url: newImageUrl });
    }
  };

  if (isLoading) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
          <div className="loading">Loading project details...</div>
        </div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content xlarge" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Project {project.project_id}</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="project-detail">
            <div className="detail-section">
              <h3>Rate This Project</h3>
              <div className="rating-inputs">
                <div className="rating-input">
                  <label>Office Rating (0-5)</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={ratings.office_rating || project.office_rating || ''}
                    onChange={(e) =>
                      setRatings({ ...ratings, office_rating: parseFloat(e.target.value) || undefined })
                    }
                  />
                </div>
                <div className="rating-input">
                  <label>Field Rating (0-5)</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={ratings.field_rating || project.field_rating || ''}
                    onChange={(e) =>
                      setRatings({ ...ratings, field_rating: parseFloat(e.target.value) || undefined })
                    }
                  />
                </div>
                <div className="rating-input">
                  <label>Materials Rating (0-5)</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={ratings.materials_rating || project.materials_rating || ''}
                    onChange={(e) =>
                      setRatings({ ...ratings, materials_rating: parseFloat(e.target.value) || undefined })
                    }
                  />
                </div>
                <div className="rating-input">
                  <label>Progress Rating (0-5)</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={ratings.progress_rating || project.progress_rating || ''}
                    onChange={(e) =>
                      setRatings({ ...ratings, progress_rating: parseFloat(e.target.value) || undefined })
                    }
                  />
                </div>
              </div>
              <button className="submit-ratings-button" onClick={handleSubmitRatings}>
                Submit Ratings
              </button>
            </div>

            <div className="detail-section">
              <h3>Add Image</h3>
              <div className="image-form">
                <select
                  value={imageType}
                  onChange={(e) => setImageType(e.target.value as ProjectImageType)}
                >
                  {Object.values(ProjectImageType).map((type) => (
                    <option key={type} value={type}>
                      {type.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Image URL"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                />
                <button onClick={handleAddImage}>Add Image</button>
              </div>
              <div className="images-list">
                {project.images && project.images.length > 0 ? (
                  project.images.map((img) => (
                    <div key={img.id} className="image-item">
                      <span className="image-type">{img.image_type}</span>
                      <a href={img.image_url} target="_blank" rel="noopener noreferrer">
                        {img.image_name}
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="no-items">No images uploaded</p>
                )}
              </div>
            </div>

            <div className="detail-section">
              <h3>Add Review Note</h3>
              <div className="note-form">
                <textarea
                  placeholder="Write your review note..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  rows={3}
                />
                <button onClick={handleAddNote}>Add Note</button>
              </div>
              <div className="notes-list">
                {project.notes && project.notes.length > 0 ? (
                  project.notes.map((note) => (
                    <div key={note.id} className="note-item">
                      <p>{note.content}</p>
                      <small>{new Date(note.created_at).toLocaleString()}</small>
                    </div>
                  ))
                ) : (
                  <p className="no-items">No notes added</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="secondary-button" onClick={onClose}>
            Close
          </button>
          {project.status !== 'COMPLETED' && (
            <button
              className="complete-button"
              onClick={() => completeMutation.mutate()}
            >
              Complete Verification
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
