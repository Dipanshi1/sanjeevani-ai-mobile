import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export default function AssistantScreen() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [question, setQuestion] = useState('');
    const sendMessage = () => {
        if (!question.trim()) {
            return;
        }

        const newMessage: Message = {
          id: Date.now().toString(),
          role: 'user',
          content: question.trim(),
        };

      const assistantMessage: Message = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        content:
          'I can help you understand general health information. Please tell me more about your symptoms.',
      };

      setMessages((currentMessages) => [
        ...currentMessages,
        newMessage,
        assistantMessage,
      ]);

        setQuestion('');
      };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sanjeevani AI</Text>

      <Text style={styles.subtitle}>
        Ask a health question in your language.
      </Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.role === 'user'
                ? styles.userBubble
                : styles.assistantBubble,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.role === 'user'
                  ? styles.userText
                  : styles.assistantText,
              ]}
            >
              {item.content}
            </Text>
          </View>
        )}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContainer}
      />
    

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
  messagesList: {
    flex: 1,
  },

  messagesContainer: {
    paddingVertical: 12,
  },

messageBubble: {
  borderRadius: 16,
  paddingHorizontal: 16,
  paddingVertical: 12,
  marginBottom: 10,
  maxWidth: '85%',
},

userBubble: {
  alignSelf: 'flex-end',
  backgroundColor: '#4F46E5',
},

assistantBubble: {
  alignSelf: 'flex-start',
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#EAECF0',
},

messageText: {
  fontSize: 15,
  lineHeight: 21,
},

userText: {
  color: '#FFFFFF',
},

assistantText: {
  color: '#101828',
},
});
