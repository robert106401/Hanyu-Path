import { registerRootComponent } from 'expo';
import App from './App';
import { Gallery } from './src/dev/Gallery';

const gallery = typeof window !== 'undefined' && window.location?.search.includes('gallery');
registerRootComponent(gallery ? Gallery : App);
