import { mount } from 'svelte'
import './styles/app.css'
import App from './App.svelte'
import 'github-markdown-css/github-markdown.css';

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
