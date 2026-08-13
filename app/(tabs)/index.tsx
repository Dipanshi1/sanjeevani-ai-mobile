import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.greeting}>Good morning 👋</Text>

        <Text style={styles.title}>
          How can we help you today?
        </Text>

        <Pressable style={styles.assistantCard}>
          <View style={styles.assistantContent}>
            <Text style={styles.assistantLabel}>SANJEEVANI AI</Text>

            <Text style={styles.assistantTitle}>
              Ask your health assistant
            </Text>

            <Text style={styles.assistantDescription}>
              Get simple, reliable health guidance in your language.
            </Text>
          </View>

          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Quick access</Text>

        <View style={styles.quickAccessRow}>
          <Pressable style={styles.quickCard}>
            <Text style={styles.quickIcon}>🩺</Text>
            <Text style={styles.quickTitle}>Health</Text>
            <Text style={styles.quickDescription}>
              Get health guidance
            </Text>
          </Pressable>

          <Pressable style={styles.quickCard}>
            <Text style={styles.quickIcon}>📋</Text>
            <Text style={styles.quickTitle}>Schemes</Text>
            <Text style={styles.quickDescription}>
              Find government schemes
            </Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Health today</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Your health, made simpler.
          </Text>

          <Text style={styles.infoDescription}>
            Sanjeevani AI helps you understand health information
            and find the right resources when you need them.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },

  content: {
    padding: 24,
    paddingTop: 64,
    paddingBottom: 40,
  },

  greeting: {
    fontSize: 16,
    color: '#667085',
    marginBottom: 8,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#101828',
    lineHeight: 38,
    marginBottom: 24,
  },

  assistantCard: {
    backgroundColor: '#4F46E5',
    borderRadius: 24,
    padding: 24,
    minHeight: 190,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 32,
  },

  assistantContent: {
    flex: 1,
    paddingRight: 16,
  },

  assistantLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#C7D2FE',
    marginBottom: 10,
  },

  assistantTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 30,
    marginBottom: 10,
  },

  assistantDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: '#E0E7FF',
  },

  arrow: {
    fontSize: 28,
    color: '#FFFFFF',
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 14,
  },

  quickAccessRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },

  quickCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    minHeight: 150,
    borderWidth: 1,
    borderColor: '#EAECF0',
  },

  quickIcon: {
    fontSize: 28,
    marginBottom: 16,
  },

  quickTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 6,
  },

  quickDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: '#667085',
  },

  infoCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 20,
    padding: 20,
  },

  infoTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#312E81',
    marginBottom: 8,
  },

  infoDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: '#4338CA',
  },
});