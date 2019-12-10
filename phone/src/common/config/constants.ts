import {Configs} from './config';

const CommonConstants = {
    apiVersion: '1000',
    domain: 'encake.com',
    eventManagerLogging: false
};

export const Constants = {...CommonConstants,...Configs};