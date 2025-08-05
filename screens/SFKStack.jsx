import SFK from '../components/SFK/SFK';
import Ticket from '../components/SFK/Ticket';
import { createStackNavigator } from '@react-navigation/stack';
import { useState } from 'react';

const Stack = createStackNavigator();

export default function SFKStack() {
    const [ticket, setTicket] = useState("");

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Home"
                options={{ headerShown: false }}
            >
                {({ navigation }) => {
                    const raiseTicket = (type) => {
                        setTicket(type);
                        navigation.navigate("Ticket");
                    };
                    return <SFK raiseTicket={raiseTicket} />;
                }}
            </Stack.Screen>
            <Stack.Screen
                name="Ticket"
                options={{ headerShown: false }}
            >
                {() => <Ticket ticket={ticket} />}
            </Stack.Screen>
        </Stack.Navigator>
    );
}

