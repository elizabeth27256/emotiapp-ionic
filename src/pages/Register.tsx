import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonText
} from '@ionic/react';

import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import './Register.css';

const Register: React.FC = () => {
  const history = useHistory();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const register = () => {
    if (!name || !email || !password || !confirmPassword) {
      setError('Todos los campos son obligatorios');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setError('');
    console.log({ name, email, password });

    // Conectar backend
    history.push('/tab1');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="register-page">
        <div className="register-container">

          <div className="register-card">

            <IonText className="register-title">
              🌱 Crear cuenta
            </IonText>

            <IonText className="register-subtitle">
              Empieza tu camino emocional
            </IonText>

            <IonInput
              className="register-input"
              label="Nombre completo"
              labelPlacement="stacked"
              placeholder="Tu nombre"
              value={name}
              onIonChange={e => setName(e.detail.value!)}
            />

            <IonInput
              className="register-input"
              label="Correo electrónico"
              labelPlacement="stacked"
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onIonChange={e => setEmail(e.detail.value!)}
            />

            <IonInput
              className="register-input"
              label="Contraseña"
              labelPlacement="stacked"
              type="password"
              placeholder="••••••••"
              value={password}
              onIonChange={e => setPassword(e.detail.value!)}
            />

            <IonInput
              className="register-input"
              label="Confirmar contraseña"
              labelPlacement="stacked"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onIonChange={e => setConfirmPassword(e.detail.value!)}
            />

            {error && (
              <IonText color="danger" className="register-error">
                {error}
              </IonText>
            )}

            <IonButton
              expand="block"
              className="register-button"
              onClick={register}
            >
              Crear cuenta
            </IonButton>

            <IonText className="register-text">
              ¿Ya tienes cuenta?{' '}
              <span
                className="register-link"
                onClick={() => history.push('/tab1')}
              >
                Inicia sesión 💙
              </span>
            </IonText>

          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
