import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText
} from '@ionic/react';

import { useState } from 'react';
import { useHistory } from 'react-router-dom';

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

    // luego aquí conectas con backend
    history.push('/tab1'); // vuelve al login
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Crear cuenta</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <IonItem>
          <IonLabel position="floating">Nombre completo</IonLabel>
          <IonInput
            value={name}
            onIonChange={e => setName(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="floating">Correo electrónico</IonLabel>
          <IonInput
            type="email"
            value={email}
            onIonChange={e => setEmail(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="floating">Contraseña</IonLabel>
          <IonInput
            type="password"
            value={password}
            onIonChange={e => setPassword(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="floating">Confirmar contraseña</IonLabel>
          <IonInput
            type="password"
            value={confirmPassword}
            onIonChange={e => setConfirmPassword(e.detail.value!)}
          />
        </IonItem>

        {error && (
          <IonText color="danger" className="ion-margin-top">
            {error}
          </IonText>
        )}

        <IonButton
          expand="block"
          className="ion-margin-top"
          onClick={register}
        >
          Registrarse
        </IonButton>

      </IonContent>
    </IonPage>
  );
};

export default Register;
