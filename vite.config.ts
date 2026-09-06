import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          services: path.resolve(__dirname, 'services.html'),
          portfolio: path.resolve(__dirname, 'portfolio.html'),
          'multimodal-rag-system': path.resolve(__dirname, 'multimodal-rag-system.html'),
          voicera: path.resolve(__dirname, 'voicera.html'),
          'loan-document-management': path.resolve(__dirname, 'loan-document-management.html'),
          'investor360-chat': path.resolve(__dirname, 'investor360-chat.html'),
          'soc-ai-mcp': path.resolve(__dirname, 'soc-ai-mcp.html'),
          'nl-to-dashboard': path.resolve(__dirname, 'nl-to-dashboard.html'),
          'devsecops-maturity': path.resolve(__dirname, 'devsecops-maturity.html'),
          'ai-legal-notice': path.resolve(__dirname, 'ai-legal-notice.html'),
          'social-commerce-support': path.resolve(__dirname, 'social-commerce-support.html'),
          'universal-automation': path.resolve(__dirname, 'universal-automation.html'),
          'ai-consulting-services': path.resolve(__dirname, 'ai-consulting-services.html'),
          'ai-strategy-consulting': path.resolve(__dirname, 'ai-strategy-consulting.html'),
          'ai-agent-development': path.resolve(__dirname, 'ai-agent-development.html'),
          'ai-chatbot-development': path.resolve(__dirname, 'ai-chatbot-development.html'),
          'voice-ai-solutions': path.resolve(__dirname, 'voice-ai-solutions.html'),
          'generative-ai-dev': path.resolve(__dirname, 'generative-ai-dev.html'),
          'rag-systems': path.resolve(__dirname, 'rag-systems.html'),
          'ai-automation-workflows': path.resolve(__dirname, 'ai-automation-workflows.html'),
          'document-ai': path.resolve(__dirname, 'document-ai.html'),
          'computer-vision': path.resolve(__dirname, 'computer-vision.html'),
          'machine-learning-solutions': path.resolve(__dirname, 'machine-learning-solutions.html'),
          'custom-software-dev': path.resolve(__dirname, 'custom-software-dev.html'),
          'web-development': path.resolve(__dirname, 'web-development.html'),
          'mobile-app-development': path.resolve(__dirname, 'mobile-app-development.html'),
          'backend-development': path.resolve(__dirname, 'backend-development.html'),
          'frontend-development': path.resolve(__dirname, 'frontend-development.html'),
          'cloud-solutions': path.resolve(__dirname, 'cloud-solutions.html'),

          analytics: path.resolve(__dirname, 'data-analytics.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
