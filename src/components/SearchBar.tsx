import { useState } from "react"
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native"

interface SearchBarProps {
    onSearch: (cityName: string) => void
    disabled: boolean
}

export default function SearchBar({ onSearch, disabled }: SearchBarProps) {
  const [cityName, setCityName] = useState<string>('');

  const handleSearch = (): void => {
    const trimmedName = cityName.trim();
    // Ignore empty searches so we don't call the API for nothing
    if (trimmedName.length > 0) {
      onSearch(trimmedName);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search city, e.g. Oulu"
        value={cityName}
        onChangeText={setCityName}
        onSubmitEditing={handleSearch} 
        returnKeyType="search"
        autoCorrect={false}
        maxLength={60} 
        editable={!disabled}
      />
      <Pressable style={[styles.button, disabled && styles.disabled]} onPress={handleSearch} disabled={disabled}>
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#1e5fa8',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
})