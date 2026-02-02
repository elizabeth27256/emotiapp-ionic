import {
  IonContent,
  IonPage,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText
} from '@ionic/react';

import { useState } from 'react';
import { useHistory } from 'react-router-dom';

import './Tab1.css';

const Tab1: React.FC = () => {
  const history = useHistory();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    console.log(email, password);
    // luego conectas con backend
    history.push('/tab2');
  };

  return (
    <IonPage className="login-page">
      <IonContent fullscreen>
        <div className="login-container">
          <div className="login-card">

            {/* Mensaje emocional */}
            <IonText className="emotion-greeting">
              💙EMOTIAPP💙
            </IonText>

            <IonText className="emotion-subtitle">
              Inicia Sesión
            </IonText>

            {/* Inputs */}
            <IonItem className="emotion-input">
              <IonLabel position="floating">Correo electrónico</IonLabel>
              <IonInput
                type="email"
                value={email}
                onIonChange={e => setEmail(e.detail.value!)}
              />
            </IonItem>

            <IonItem className="emotion-input">
              <IonLabel position="floating">Contraseña</IonLabel>
              <IonInput
                type="password"
                value={password}
                onIonChange={e => setPassword(e.detail.value!)}
              />
            </IonItem>

            {/* Botón */}
            <IonButton
              expand="block"
              className="login-button"
              onClick={login}
            >
              Entrar a EmotiApp
            </IonButton>

            {/* Registro */}
            <IonText className="register-text">
              ¿Es tu primera vez aquí?
              <span
                className="register-link"
                onClick={() => history.push('/register')}
              >
                {' '}Crea tu cuenta 🌱
              </span>
            </IonText>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
