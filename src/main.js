/*
 * @Description: 
 * @Author: your name
 * @version: 
 * @Date: 2024-06-27 15:20:20
 * @LastEditors: your name
 * @LastEditTime: 2024-06-27 15:34:43
 */
import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(Antd).mount('#app')
