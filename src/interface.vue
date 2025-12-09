<template>
  <!-- <v-form> -->
  <div class="image-generator-container">
    <v-input
      v-model="prompt"
      placeholder="Enter a prompt to generate an image"
      :disabled="loading"
    />
    <v-button @click="generateImage" :disabled="loading || !prompt">
      <v-progress-circular v-if="loading" indeterminate />
      <span v-else>Generate Image</span>
    </v-button>
  </div>

  <div v-if="imageUrl" class="image-preview">
    <img :src="imageUrl" alt="Generated Image" />
    <!-- <v-button @click="saveImage" :disabled="saving">
        <v-progress-circular v-if="saving" indeterminate />
        <span v-else>Save Image</span>
      </v-button> -->
  </div>
  <div v-if="value && !imageUrl">
    <img :src="`/assets/${value}?key=system-large-contain`" alt="Saved Image" />
  </div>
  <!-- </v-form> -->
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useApi } from "@directus/extensions-sdk";
import { GoogleGenAI } from "@google/genai";

const props = defineProps({
  value: {
    type: String,
    default: null,
  },
  geminiApiKey: {
    type: String,
    default: null,
  },
});

const emit = defineEmits(["input"]);

const prompt = ref("");
const loading = ref(false);
const saving = ref(false);
const imageUrl = ref<string | null>(null);
const generatedFileId = ref<string | null>(null);

const ai = new GoogleGenAI({ apiKey: props.geminiApiKey });

const api = useApi();

async function generateImage() {
  loading.value = true;
  imageUrl.value = null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt.value,
    });
    for (const part of response?.candidates?.[0]?.content?.parts ?? []) {
      if (part.text) {
        console.log("part", part.text);
      } else if (part.inlineData?.data) {
        const imageData = part.inlineData.data;
        const mimeType = part.inlineData.mimeType || "image/png";

        // Convert base64 to blob (handle both with and without data URI prefix)
        let base64Data = imageData;
        if (imageData.includes(",")) {
          base64Data = imageData.split(",")[1] || "";
        }

        const binaryString = atob(base64Data);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: mimeType });

        // Upload to Directus
        saving.value = true;
        try {
          const formData = new FormData();
          const extension = mimeType.split("/")[1] || "png";
          const fileName = `generated-image-${Date.now()}.${extension}`;
          formData.append("file", blob, fileName);

          const { data: file } = await api.post("/files", formData);

          console.log("file", file);

          generatedFileId.value = file.data.id;
          imageUrl.value = `/assets/${file.data.id}?key=system-large-contain`;

          emit("input", file.data.id);
        } catch (error) {
          console.error("Error saving image:", error);
        } finally {
          saving.value = false;
        }
      }
    }
  } catch (error) {
    console.error(error);
    // You might want to show an error message to the user
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.image-generator-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
}
.image-preview {
  margin-top: 16px;
}
img {
  max-width: 100%;
  height: auto;
  margin-bottom: 16px;
}
</style>
