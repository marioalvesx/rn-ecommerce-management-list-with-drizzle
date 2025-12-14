import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import { Alert, Button, FlatList, View } from "react-native";

import { Filter } from "@/components/Filter";
import { Input } from "@/components/Input";
import { Product } from "@/components/Product";
import * as schema from "@/database/schema";
import { and, eq } from "drizzle-orm";
import { router } from "expo-router";
import { useEffect, useState } from "react";

export default function Index() {
  const [nameNewProduct, setNameNewProduct] = useState("");
  const [categorySelected, setCategorySelected] = useState<number | null>(null);
  const [categories, setCategories] = useState<schema.Category[]>([]);

  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });

  const { data: products } = useLiveQuery(
    drizzleDb
      .select()
      .from(schema.product)
      .where(
        and(
          categorySelected
            ? eq(schema.product.category, categorySelected)
            : undefined
        )
      ),
    [categorySelected]
  );

  async function fetchCategories() {
    try {
      const data = await drizzleDb.query.category.findMany();
      console.log(data);

      setCategories(data);
    } catch (error) {}
  }

  function handleCategorySelect(categoryId: number) {
    if (categorySelected === categoryId) {
      return setCategorySelected(0);
    }

    setCategorySelected(categoryId);
  }

  async function handleAddProduct() {
    try {
      if (!nameNewProduct.trim() || !categorySelected) {
        return Alert.alert(
          "Erro",
          "Nome do produto e categoria são obrigatórios"
        );
      }

      await drizzleDb.insert(schema.product).values({
        name: nameNewProduct,
        category: categorySelected,
      });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <View style={{ flex: 1, paddingTop: 72, gap: 16 }}>
      <View style={{ padding: 24, gap: 12 }}>
        <Input placeholder="Nome do Produto" onChangeText={setNameNewProduct} />
        <Button title="Adicionar produto" onPress={handleAddProduct} />
      </View>
      <FlatList
        data={categories}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Filter
            title={item.name}
            onPress={() => handleCategorySelect(item.id)}
            isSelected={categorySelected === item.id}
          />
        )}
        horizontal
        style={{ maxHeight: 34 }}
        contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
        showsHorizontalScrollIndicator={false}
      />

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Product
            title={item.name}
            onPress={() => router.navigate(`/product/${item.id}`)}
          />
        )}
        style={{ paddingHorizontal: 24 }}
        contentContainerStyle={{ gap: 12 }}
      />
    </View>
  );
}
