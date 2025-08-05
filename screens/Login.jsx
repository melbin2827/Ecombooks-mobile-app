import {useState, useContext} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  ImageBackground,
} from 'react-native';
import {AuthContext} from '../context/AuthContext';

export default function Login() {
  const {login, saveLinkedAccounts} = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState('');

  const validateForm = () => {
    if (!email || !password) {
      setErrors('Email & Password required');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      try {
        const response = await fetch(
          'https://ecombooks.co.in/client/api/ecombooks_login',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: 'api@ecombooks.co.in',
              password: 'ecombooks@999',
              ecombooks_username: email,
              ecombooks_password: password,
            }),
          },
        );

        if (response.ok) {
          const result = await response.json();

          if (result.success) {
            const userID = result.user_details[0].user_id;
            login(userID);

            const formdata = new FormData();
            formdata.append('username', 'api@ecombooks.co.in');
            formdata.append('password', 'ecombooks@999');
            formdata.append('user_id', userID);

            const requestOptions = {
              method: 'POST',
              body: formdata,
              redirect: 'follow',
            };

            fetch(
              'https://ecombooks.co.in/client/api/get_linked_account',
              requestOptions,
            )
              .then(response => response.json())
              .then(result => {
                if (result?.data?.Accounts?.length > 0) {
                  const accounts = result.data.Accounts.map(account => ({
                    id: account.link_account_id,
                    email: account.email,
                  }));
                  saveLinkedAccounts(accounts); // Update the state in AuthContext
                }
              })
              .catch(error => console.error(error));
          } else {
            setErrors('Incorrect username or password'); // Generic error
          }
        }
      } catch (error) {
        console.error('Fetch Error:', error); // Log actual error for debugging
        setErrors('Something went wrong. Please try again later.');
      }
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/LoginBackground.png')}
        style={styles.background}
        resizeMode="cover">
        <View style={styles.overlay} />
      </ImageBackground>

      <KeyboardAvoidingView behavior="padding" style={styles.foreground}>
        <Image
          source={require('../assets/Ecombooks.png')}
          style={styles.image}
        />

        {errors ? <Text style={styles.errorText}>{errors}</Text> : null}

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          onChangeText={setPassword}
          value={password}
          placeholder="Password"
          secureTextEntry
        />
        {errors.password ? (
          <Text style={styles.errorText}>{errors.password}</Text>
        ) : null}

        <View style={styles.buttonContainer}>
          <Button title="LOGIN" onPress={handleSubmit} color="#1a73e8" />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    width: '110%',
    height: '65%',
    top: '33%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(245, 245, 245, 0.93)',
  },
  foreground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    width: '85%',
    height: 40,
    marginBottom: 12,
    borderWidth: 1,
    padding: 10,
    borderRadius: 25,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    color: 'black',
  },
  label: {
    width: '82%',
    marginBottom: 5,
    fontSize: 16,
    color: '#212121',
  },
  buttonContainer: {
    width: '30%',
    marginTop: 10,
  },
  image: {
    width: 240,
    height: 120,
    resizeMode: 'contain',
  },
  errorText: {
    color: '#ff404d',
    marginBottom: 10,
  },
});
