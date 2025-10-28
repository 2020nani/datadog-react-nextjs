import { datadogLogs } from '@datadog/browser-logs';
import { datadogRum } from '@datadog/browser-rum';
import '../styles/styles.css';

datadogLogs.init({
  clientToken: 'SEU_CLIENT_TOKEN',
  site: 'datadoghq.com',
  forwardErrorsToLogs: true,
  sampleRate: 100,
});

datadogRum.init({
  applicationId: 'SEU_APPLICATION_ID',
  clientToken: 'SEU_CLIENT_TOKEN',
  site: 'datadoghq.com',
  service: 'nextjs-app',
  env: 'dev',
  version: '1.0.0',
  sampleRate: 100,
  trackInteractions: true,
});

datadogRum.startSessionReplayRecording();

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
