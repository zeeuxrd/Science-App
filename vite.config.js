import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function copyArtifactAssetsPlugin() {
  return {
    name: 'copy-artifact-assets',
    buildStart() {
      try {
        const srcBrain = 'C:/Users/Lenovo/.gemini/antigravity-ide/brain/1290a7ae-4bef-4314-bcd4-1f3440ae14ca';
        const targetDashDir = path.resolve(__dirname, 'src/assets/dashboard');
        const targetQuizDir = path.resolve(__dirname, 'src/assets/quiz-options');
        if (!fs.existsSync(targetDashDir)) fs.mkdirSync(targetDashDir, { recursive: true });
        if (!fs.existsSync(targetQuizDir)) fs.mkdirSync(targetQuizDir, { recursive: true });

        const dashFiles = [
          { src: 'nav_home_3d_1785250045756.png', dest: 'nav-home-3d.png' },
          { src: 'nav_fire_3d_1785250060522.png', dest: 'nav-fire-3d.png' },
          { src: 'nav_chat_3d_1785250074765.png', dest: 'nav-chat-3d.png' },
        ];

        dashFiles.forEach(({ src, dest }) => {
          const srcPath = path.join(srcBrain, src);
          const destPath = path.join(targetDashDir, dest);
          if (fs.existsSync(srcPath)) fs.copyFileSync(srcPath, destPath);
        });

        const quizFiles = [
          { src: 'quiz_option_earth_1785197706530.png', dest: 'earth.png' },
          { src: 'quiz_option_sun_1785197724841.png', dest: 'sun.png' },
          { src: 'quiz_option_moon_1785197736966.png', dest: 'moon.png' },
          { src: 'quiz_option_mars_1785197747469.png', dest: 'mars.png' },
          { src: 'quiz_option_rain_1785197775149.png', dest: 'rain.png' },
          { src: 'quiz_option_rainbow_1785197785297.png', dest: 'rainbow.png' },
          { src: 'quiz_option_flower_1785197794607.png', dest: 'flower.png' },
          { src: 'quiz_option_venus_1785198113207.png', dest: 'venus.png' },
          { src: 'quiz_option_jupiter_1785198122942.png', dest: 'jupiter.png' },
          { src: 'quiz_option_star_1785198133166.png', dest: 'star.png' },
          { src: 'quiz_option_rocket_1785198202530.png', dest: 'rocket.png' },
          { src: 'quiz_option_saturn_1785198212990.png', dest: 'saturn.png' },
        ];

        quizFiles.forEach(({ src, dest }) => {
          const srcPath = path.join(srcBrain, src);
          const destPath = path.join(targetQuizDir, dest);
          if (fs.existsSync(srcPath)) fs.copyFileSync(srcPath, destPath);
        });
      } catch (e) {
        console.warn('Asset copy warning:', e.message);
      }
    }
  };
}

export default defineConfig({
  plugins: [copyArtifactAssetsPlugin(), react()],
});
