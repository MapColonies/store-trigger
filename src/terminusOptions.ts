import { TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const stubHealthCheck = async (): Promise<void> => Promise.resolve();

  return {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    healthChecks: { '/liveness': stubHealthCheck },
    onSignal: container.resolve('onSignal'),
  };
};
