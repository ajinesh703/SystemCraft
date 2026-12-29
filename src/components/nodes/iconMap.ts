import React from 'react';
import {
  ServerIcon,
  LoadBalancerIcon,
  ApiGatewayIcon,
  ContainerIcon,
  ServerlessFunctionIcon,
  CdnIcon,
} from '../../icons/compute';
import {
  SqlDatabaseIcon,
  NoSqlDatabaseIcon,
  CacheIcon,
  ObjectStorageIcon,
  DataWarehouseIcon,
} from '../../icons/storage';
import {
  MessageQueueIcon,
  PubSubIcon,
  WebhookIcon,
} from '../../icons/messaging';
import {
  FirewallIcon,
  DnsIcon,
  VpnIcon,
  RouterIcon,
} from '../../icons/networking';
import {
  WebClientIcon,
  MobileClientIcon,
  BrowserIcon,
} from '../../icons/client';
import {
  UserIcon,
  ExternalServiceIcon,
  MicroserviceIcon,
  CloudBoundaryIcon,
} from '../../icons/generic';
import {
  AuthServiceIcon,
  OAuthProviderIcon,
  EncryptionIcon,
} from '../../icons/auth';
import { IconProps } from '../../icons/types';

type IconComponent = React.FC<IconProps>;

const iconMap: Record<string, IconComponent> = {
  server: ServerIcon,
  loadBalancer: LoadBalancerIcon,
  apiGateway: ApiGatewayIcon,
  container: ContainerIcon,
  serverless: ServerlessFunctionIcon,
  cdn: CdnIcon,
  sqlDatabase: SqlDatabaseIcon,
  noSqlDatabase: NoSqlDatabaseIcon,
  cache: CacheIcon,
  objectStorage: ObjectStorageIcon,
  dataWarehouse: DataWarehouseIcon,
  messageQueue: MessageQueueIcon,
  pubSub: PubSubIcon,
  webhook: WebhookIcon,
  firewall: FirewallIcon,
  dns: DnsIcon,
  vpn: VpnIcon,
  router: RouterIcon,
  webClient: WebClientIcon,
  mobileClient: MobileClientIcon,
  browser: BrowserIcon,
  user: UserIcon,
  externalService: ExternalServiceIcon,
  microservice: MicroserviceIcon,
  cloudBoundary: CloudBoundaryIcon,
  authService: AuthServiceIcon,
  oauthProvider: OAuthProviderIcon,
  encryption: EncryptionIcon,
};

export function getIconComponent(iconName: string): IconComponent | null {
  return iconMap[iconName] || null;
}
