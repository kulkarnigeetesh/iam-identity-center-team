import { AmplifyAuthCognitoStackTemplate } from '@aws-amplify/cli-extensibility-helper';

export function override(resources: AmplifyAuthCognitoStackTemplate) {
  // Harden: disable public self-registration on the Cognito user pool. Only the
  // IdC-federated (SAML) path can create/sign in users; the self-service SignUp API
  // and hosted-UI signup are blocked. SAML federation still auto-provisions users on
  // first login (federated user creation is NOT gated by AllowAdminCreateUserOnly).
  // Closes the surface flagged by TEAM issue #548 (open self-registration + fail-open
  // PreTokenGeneration). Verify SAML login still works after the first build carrying this.
  resources.userPool.addPropertyOverride(
    'AdminCreateUserConfig.AllowAdminCreateUserOnly',
    true
  );
}
