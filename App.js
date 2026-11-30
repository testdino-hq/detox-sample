import { useState } from 'react';
import { Pressable, SafeAreaView, Text, TextInput } from 'react-native';

// A small screen with something to type, something to tap and something that changes, so that the
// reporter has passing tests, a deliberate failure and a retry to report.
export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <Text testID="title">Detox sample</Text>
      <TextInput testID="name" placeholder="Your name" value={name} onChangeText={setName} style={{ borderWidth: 1, width: 200, padding: 8 }} />
      <Text testID="greeting">{name ? `Hello, ${name}` : 'Hello'}</Text>
      <Pressable testID="add" onPress={() => setCount((n) => n + 1)} style={{ padding: 12, backgroundColor: '#ddd' }}>
        <Text>Add one</Text>
      </Pressable>
      <Text testID="count">{`Count: ${count}`}</Text>
    </SafeAreaView>
  );
}
