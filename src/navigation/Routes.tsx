import {NavigationContainer} from '@react-navigation/native';
import AuthStack from './AuthStack';
import ProtectedStack from './ProtectedStack';
import {useAuthentication} from '../contexts/authentication-provider';
import {Text} from 'react-native';

const Routes = () => {
  //auth logic
  const {userWithToken, isLoading} = useAuthentication();

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  const isAuthenticated = userWithToken ? true : false;

  return (
    <NavigationContainer>
      {isAuthenticated ? ProtectedStack() : AuthStack()}
    </NavigationContainer>
  );
};

export default Routes;
