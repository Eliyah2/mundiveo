/** Upload section: choose or drag and drop a video file format (F13a). */
import { useRef, useState } from 'react';
import { IonButton, IonText } from '@ionic/react';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

const ACCEPTED_TYPES = [
  'video/mp4',
  'video/webm',
  'video/ogg',
  'video/quicktime',
];

export default function UploadZone() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Only accept supported video formats within the size limit.
  const validateFile = (file: File | undefined) => {
    if (!file) return;

    // Don't accept unsupported types!
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Please select a supported video file.');
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('The video must be smaller than 100 MB.');
      setSelectedFile(null);
      return;
    }

    setError(null);
    setSelectedFile(file);
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    validateFile(event.target.files?.[0]);
  };

  const handleDrop = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDragging(false);

    validateFile(event.dataTransfer.files[0]);
  };

  const handleDragOver = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <section
      className={`upload-zone ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/webm,video/ogg,video/quicktime"
        onChange={handleFileChange}
        hidden
      />

      <IonButton onClick={openFilePicker}>
        Choose video
      </IonButton>

      <p>Or drag and drop a video here</p>

      {error && (
        <IonText color="danger">
          <p>{error}</p>
        </IonText>
      )}

      {selectedFile && (
        <div>
          <p>File: {selectedFile.name}</p>
          <p>
            Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
          </p>
        </div>
      )}
    </section>
  );
}