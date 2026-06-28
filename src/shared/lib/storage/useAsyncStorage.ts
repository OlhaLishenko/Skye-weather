import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export function useAsyncStorage<P extends { id: string }>(
  key: string,
  defaultValue: P[],
) {
  const [value, setValue] = useState<P[]>(defaultValue);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadValue = async () => {
      try {
        const storedValue = await AsyncStorage.getItem(key);

        if (storedValue !== null) {
          setValue(JSON.parse(storedValue));
        }
      } catch {
        setValue(defaultValue);
        setError("Failed to load favorites");
      } finally {
        setIsLoading(false);
      }
    };

    loadValue();
  }, [key]);

  const updateStorage = async (updater: (prev: P[]) => P[]) => {
    const next = updater(value);
    setValue(next);

    try {
      await AsyncStorage.setItem(key, JSON.stringify(next));
    } catch {
      setError("Failed to update favorites");
    }
  };

  const saveInStorage = (item: P) =>
    updateStorage((prev) =>
      prev.some((x) => x.id === item.id) ? prev : [...prev, item],
    );

  const deleteFromStorage = async (id: string) =>
    updateStorage((prev) => prev.filter((city) => city.id !== id));

  return {
    value,
    saveInStorage,
    deleteFromStorage,
    isLoading,
    error,
  } as const;
}
