#!/usr/bin/env node
import { App } from 'aws-cdk-lib';
import {CdkStack} from '../lib/cdk-stack';

const app = new App();
new CdkStack(app, 'cdk-stack', {
  stackName: 'cdk-stack',
  env: {account: '683632040816', region: 'eu-west-1'},
 
});
