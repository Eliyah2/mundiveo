
import {
  IonMenu,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonMenuToggle,
} from "@ionic/react";

import { useLocation } from "react-router-dom";

const menuItems = [
  { title: "Dashboard", url: "/studio" },
  { title: "Videos", url: "/studio/videos" },
  { title: "Analytics", url: "/studio/analytics" },
  { title: "Monetization", url: "/studio/monetization" },
  { title: "Comments", url: "/studio/comments" },
];

const StudioMenu: React.FC = () => {
  const location = useLocation();

  return (
    <IonMenu contentId="main-content" type="overlay">
      <IonContent className="studio-menu">
        <IonList>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.url;

            return (
              <IonMenuToggle key={item.url} autoHide={false}>
                <IonItem
                  routerLink={item.url}
                  routerDirection="root"
                  button
                  lines="none"
                  className={isActive ? "menu-item active" : "menu-item"}
                >
                  <IonLabel>{item.title}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default StudioMenu;
