/*
 * @Description: 
 * @Author: your name
 * @version: 
 * @Date: 2024-06-24 09:10:00
 * @LastEditors: your name
 * @LastEditTime: 2024-06-27 15:32:12
 */
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from "url";
import cesium from 'vite-plugin-cesium'
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(),cesium()],
  resolve:{
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    }
  }
})
