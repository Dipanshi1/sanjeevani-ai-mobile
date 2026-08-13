import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function AssistantScreen() {
    const [messages, setMessages] = useState<string[]>([]);
    const [question, setQuestion] = useState('');
    const sendMessage = () => {
        if (!question.trim()) {
            return;
        }

        setMessages((currentMessages) => [
            ...currentMessages,
            question.trim(),
        ]);

        setQuestion('');
    };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sanjeevani AI</Text>

      <Text style={styles.subtitle}>
        Ask a health question in your language.
      </Text>
      <View style={styles.messagesContainer}>
  {messages.map((message, index) => (
    <View key={index} style={styles.messageBubble}>
      <Text style={styles.messageText}>{message}</Text>
    </View>
  ))}
</View>
    

<View style={styles.inputContainer}>
  <TextInput
    style={styles.input}
    placeholder="Type your health question..."
    placeholderTextColor="#98A2B3"
    value={question}
    onChangeText={setQuestion}
  />

  <Pressable
    style={styles.sendButton}
    onPress={sendMessage}
  >
    <Text style={styles.sendButtonText}>Send</Text>
  </Pressable>
 </View>
</View> );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
    padding: 24,
    paddingTop: 64,
  },
  sendButton: {
  margin: 12,
  backgroundColor: '#4F46E5',
  borderRadius: 12,
  paddingVertical: 12,
  alignItems: 'center',
},

sendButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '600',
},
  

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    color: '#667085',
    marginBottom: 28,
  },

  inputContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 16,
  },

  input: {
    minHeight: 54,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#101828',
  },
  messagesContainer: {
  marginBottom: 20,
},

messageBubble: {
  alignSelf: 'flex-end',
  backgroundColor: '#4F46E5',
  borderRadius: 16,
  paddingHorizontal: 16,
  paddingVertical: 12,
  marginBottom: 10,
  maxWidth: '85%',
},

messageText: {
  color: '#FFFFFF',
  fontSize: 15,
  lineHeight: 21,
},
});
