import { Input } from "@/components/Input";
import * as schema from "@/database/schema";
import { MaterialIcons } from "@expo/vector-icons";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { router, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Alert, Button, TouchableOpacity, View } from "react-native";

export default function Product() {
  const params = useLocalSearchParams<{ id: string }>();
  const [nameProduct, setNameProduct] = useState("");

  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });

  async function getProductById() {
    try {
      const product = await drizzleDb.query.product.findFirst({
        where: eq(schema.product.id, Number(params.id)),
      });

      setNameProduct(product?.name || "");
    } catch (error) {
      console.log(error);
    }
  }

  async function update() {
    try {
      if (!nameProduct.trim()) {
        return Alert.alert("Erro", "Nome do produto é obrigatório");
      }
      await drizzleDb
        .update(schema.product)
        .set({
          name: nameProduct,
        })
        .where(eq(schema.product.id, Number(params.id)));

      router.back();
    } catch (error) {
      console.log(error);
    }
  }

  async function remove() {
    try {
      await drizzleDb
        .delete(schema.product)
        .where(eq(schema.product.id, Number(params.id)));

      router.back();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProductById();
  }, []);

  return (
    <View style={{ flex: 1, padding: 24, paddingTop: 72, gap: 16 }}>
      <TouchableOpacity onPress={() => router.back()}>
        <MaterialIcons name="arrow-back" size={24} color={"#000"} />
      </TouchableOpacity>
      <View style={{ padding: 24, gap: 12 }}>
        <Input
          placeholder="Nome do Produto"
          value={nameProduct}
          onChangeText={setNameProduct}
        />
        <Button title="Salvar" onPress={update} />
        <Button title="Remover" onPress={remove} />
      </View>
    </View>
  );
}
