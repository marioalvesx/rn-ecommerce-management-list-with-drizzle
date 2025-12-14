import { databaseConfig } from "@/database/database.config";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { Stack } from "expo-router";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";

import { Suspense } from "react";
import { ActivityIndicator } from "react-native";

export default function Layout() {
  const database = openDatabaseSync(databaseConfig.name);
  const drizzleDb = drizzle(database);

  useDrizzleStudio(database);

  // const { success, error } = useMigrations(drizzleDb, migrations);
  // console.log(success, error);

  return (
    <Suspense fallback={<ActivityIndicator />}>
      <SQLiteProvider
        databaseName={databaseConfig.name}
        options={{
          enableChangeListener: true,
        }}
      >
        <Stack screenOptions={{ headerShown: false }} />
      </SQLiteProvider>
    </Suspense>
  );
}
