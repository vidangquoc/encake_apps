import {Configs} from './config';

const CommonConstants = {
    apiVersion: '1000',
    domain: 'encake.com',
    eventManagerLogging: true
};

export const Constants = {...CommonConstants,...Configs};