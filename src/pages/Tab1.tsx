import {
  IonContent,
  IonPage,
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
  const [error, setError] = useState('');

  const login = () => {
    if (!email || !password) {
      setError('Por favor completa todos los campos 💙');
      return;
    }

    setError('');
    history.push('/tab2');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="login-page">
        <div className="login-wrapper">
          <div className="login-card">

            <IonText className="app-title">💙 EMOTIAPP 💙</IonText>
            <IonText className="app-subtitle">
              Inicia sesión y cuida tus emociones
            </IonText>

            <IonInput
              className="login-input"
              label="Correo electrónico"
              labelPlacement="stacked"
              placeholder="usuario@correo.com"
              type="email"
              value={email}
              onIonChange={e => setEmail(e.detail.value ?? '')}
            />

            <IonInput
              className="login-input"
              label="Contraseña"
              labelPlacement="stacked"
              placeholder="••••••••"
              type="password"
              value={password}
              onIonChange={e => setPassword(e.detail.value ?? '')}
            />

            {error && (
              <IonText color="danger" className="error-text">
                {error}
              </IonText>
            )}

            <IonButton
              expand="block"
              className="login-btn"
              onClick={login}
            >
              ENTRAR A EMOTIAPP
            </IonButton>

            <IonText className="register-text">
              ¿Es tu primera vez aquí?{' '}
              <span
                className="register-link"
                onClick={() => history.push('/register')}
              >
                Crea tu cuenta 🌱
              </span>
            </IonText>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
