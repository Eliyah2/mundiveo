
import React, { useRef, useState } from "react";
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonProgressBar, IonBadge, IonCard,
  IonCardContent, IonMenuButton, IonButtons, IonToast
} from "@ionic/react";

import "./StudioPage.css";
import StudioMenu from "../components/studio/StudioMenu";

const StudioPage: React.FC = () => {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Klaar");
  const [error, setError] = useState("");

  const selectFile = (f?: File) => {
    if (!f) return;

    if (!["mp4", "webm", "mov"].includes(f.name.split(".").pop()?.toLowerCase() || "")) {
      setError("Ongeldig bestandstype!");
      setFile(null);
      setStatus("Fout");
    } else {
      setFile(f);
      setStatus("Klaar");
      setProgress(0);
      setError("");
    }
  };

  const upload = () => {
    if (!file) return setError("Selecteer eerst een video!");

    setStatus("Uploaden");
    let p = 0;

    const timer = setInterval(() => {
      p += 10;
      setProgress(p);

      if (p >= 100) {
        clearInterval(timer);
        setStatus("Verwerken");
        setTimeout(() => setStatus("Live"), 2000);
      }
    }, 300);
  };

  return (
    <>
      <StudioMenu />
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="mundiveo-toolbar">
            <IonButtons slot="start"><IonMenuButton /></IonButtons>
            <IonTitle>Mundiveo Studio</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="studio-content">
          <div className="studio-layout">
            <h2>Creator Dashboard</h2>

            <IonCard className="upload-card">
              <IonCardContent>
                <h3>Video uploaden</h3>

                <div className="upload-zone"
                // what is e? what does it do??? this is terribly named!
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => {
                    e.preventDefault();
                    selectFile(e.dataTransfer.files[0]);
                  }}
                  onClick={() => input.current?.click()}>
                  <div className="upload-icon">↑</div>
                  <p>Sleep je video hierheen of klik om te selecteren</p>
                  <small>MP4, WebM of MOV</small>
                </div>

                <input ref={input} type="file" hidden
                  accept=".mp4,.webm,.mov"
                  onChange={e => selectFile(e.target.files?.[0])} />

                {file && <p>{file.name} ({(file.size / 1048576).toFixed(2)} MB)</p>}

                <IonButton expand="block" className="upload-button"
                  onClick={upload}
                  disabled={!file || ["Uploaden", "Verwerken", "Live"].includes(status)}>
                  Upload video
                </IonButton>

                {status === "Uploaden" && <>
                  <p>Voortgang: {progress}%</p>
                  <IonProgressBar value={progress / 100} color="success" />
                </>}

                <div className="status-section">
                  <p>Status</p>
                  <IonBadge color={status === "Live" ? "success" : status === "Fout" ? "danger" : "warning"}>
                    {status}
                  </IonBadge>
                </div>

                {status === "Live" && <p className="success-message">Video is online!</p>}

                {status === "Fout" && <IonButton onClick={upload}>Opnieuw proberen</IonButton>}
              </IonCardContent>
            </IonCard>
          </div>

          <IonToast isOpen={!!error} message={error} duration={3000}
            color="danger" onDidDismiss={() => setError("")} />
        </IonContent>
      </IonPage>
    </>
  );
};

export default StudioPage;
