// logger.js
const winston = require('winston')
const winstonDaily = require('winston-daily-rotate-file')



const combinedFormats = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message, stack }) => {
        return `[${level.toUpperCase()}] ${timestamp}: ${message} ${stack || ''}`;
    }),
);
/*
 * Log Level
 * error: 0, warn: 1, info: 2, http: 3, verbose: 4, debug: 5, silly: 6
 */
const logger = winston.createLogger({
    level: 'debug',
    format: combinedFormats,
    transports: [
        new winston.transports.Console(),
        new winstonDaily({
            filename: `app_%DATE%.log`,
            datePattern: 'YYYY-MM-DD',
            zippedArchive: true,
            maxSize: '20m',
            maxFiles: '180d',
            dirname: 'logs',
        }),
    ],
});

// const logDir = 'logs';  // logs 디렉토리 하위에 로그 파일 저장
// const { combine, timestamp, printf } = winston.format;
//
// // Define log format
// const logFormat = printf(info => {
//     return `${info.timestamp} ${info.level}: ${info.message}`;
// });

// const logger = winston.createLogger({
//     level: 'debug',
//     format: combine(
//         timestamp({
//             format: 'YYYY-MM-DD HH:mm:ss',
//         }),
//         logFormat,
//     ),
//     transports: [
//         // info 레벨 로그를 저장할 파일 설정
//         new winstonDaily({
//             // level: 'info',
//             datePattern: 'YYYY-MM-DD',
//             dirname: logDir,
//             filename: `app_%DATE%.log`,
//             maxFiles: '180d',  // 180일치 로그 파일 저장
//             zippedArchive: true,
//         }),
//         // // error 레벨 로그를 저장할 파일 설정
//         // new winstonDaily({
//         //     level: 'error',
//         //     datePattern: 'YYYY-MM-DD',
//         //     dirname: logDir,  // error.log 파일은 /logs/error 하위에 저장
//         //     filename: `%DATE%.error.log`,
//         //     maxFiles: 30,
//         //     zippedArchive: true,
//         // }),
//     ],
// });

// Production 환경이 아닌 경우(dev 등)
// if (process.env.NODE_ENV !== 'production') {
//     logger.add(new winston.transports.Console({
//         format: winston.format.combine(
//             winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
//             winston.format.colorize(),  // 색깔 넣어서 출력
//             // winston.format.simple(),  // `${info.level}: ${info.message} JSON.stringify({ ...rest })` 포맷으로 출력
//             winston.format.printf(({ timestamp, level, message, stack }) => {
//                 return `[${level.toUpperCase()}] ${timestamp}: ${message} ${stack || ''}`;
//             }),
//         )
//     }));
// }

// export { logger };
module.exports = logger;
