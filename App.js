
import Main from './components/Main';
import Screen1 from './components/Screen1';
import Screen2 from './components/Screen2';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';


export default function App() {
const Stack=createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={Main}
       />
       <Stack.Screen
       name="Pantalla1"
       component={Screen1}
       />
              <Stack.Screen
       name="Pantalla2"
       component={Screen2}
       />
      </Stack.Navigator>
    </NavigationContainer>


  );
}
