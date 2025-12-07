import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
    addDoc,
    messagesCollection,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
} from '../firebase';
import { useAuth } from '../hooks/useAuth';
import { chatStorage } from '../storage/chatStorage';

interface Message {
  id: string;
  text?: string;
  user: string;
  createdAt: any;
  imageUrl?: string;
}

export default function ChatScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOfflineMessages();
    const q = query(messagesCollection, orderBy('createdAt', 'asc'));

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: Message[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Message);
        });
        setMessages(list);
        chatStorage.saveMessages(list as any);
        setLoading(false);
      },
      (error) => {
        console.error('Error loading messages:', error);
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  const loadOfflineMessages = async () => {
    const offlineMessages = await chatStorage.getMessages();
    if (offlineMessages.length > 0) {
      setMessages(offlineMessages as any);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;
    if (!user) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    setUploading(true);
    try {
      await addDoc(messagesCollection, {
        text: message.trim(),
        user: user.displayName || user.email,
        createdAt: serverTimestamp(),
      });

      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      await chatStorage.addPendingMessage({
        text: message,
        timestamp: Date.now(),
      });
      Alert.alert('Offline', 'Message saved. Will send when online.');
    } finally {
      setUploading(false);
    }
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.msgBox,
        item.user === user?.displayName || item.user === user?.email
          ? styles.myMsg
          : styles.otherMsg,
      ]}
    >
      <Text style={styles.sender}>{item.user}</Text>
      {item.imageUrl && (
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.messageImage}
        />
      )}
      {item.text && <Text style={styles.messageText}>{item.text}</Text>}
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 10 }}
          inverted={false}
        />

        <View
          style={[
            styles.inputWrapper,
            { paddingBottom: insets.bottom + 10 },
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder="Ketik pesan..."
            value={message}
            onChangeText={setMessage}
            editable={!uploading}
            multiline
          />

          <TouchableOpacity
            style={[styles.sendButton, uploading && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={uploading}
          >
            {uploading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.sendButtonText}>Kirim</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  msgBox: {
    padding: 10,
    marginVertical: 6,
    borderRadius: 12,
    maxWidth: '80%',
  },
  myMsg: {
    backgroundColor: '#d1f0ff',
    alignSelf: 'flex-end',
  },
  otherMsg: {
    backgroundColor: '#eee',
    alignSelf: 'flex-start',
  },
  sender: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontSize: 12,
    color: '#333',
  },
  messageText: {
    fontSize: 14,
    color: '#000',
  },
  messageImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginVertical: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    elevation: 5,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10,
    padding: 10,
    borderRadius: 20,
    maxHeight: 80,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
