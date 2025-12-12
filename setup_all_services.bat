call cd notification-service
call npm install
call npm run build
call pm2 start dist/main.js --name notification-service --update-env
call cd ..

call cd transaction-service
call npm install
call npm run build
call pm2 start dist/main.js --name transaction-service --update-env
call cd ..

call cd complaint-service
call npm install
call npm run build
call pm2 start dist/main.js --name complaint-service --update-env
call cd ..

call cd giftcard-service
call npm install
call npm run build
call pm2 start dist/main.js --name giftcard-service --update-env
call cd ..

call cd log-service
call npm install
call npm run build
call pm2 start dist/main.js --name log-service --update-env
call cd ..

call cd merchant-service
call npm install
call npm run build
call pm2 start dist/main.js --name merchant-service --update-env
call cd ..

call cd user-service
call npm install
call npm run build
call pm2 start dist/main.js --name user-service --update-env
call cd ..

call cd admin-service
call npm install
call npm run build
call pm2 start dist/main.js --name admin-service --update-env
call cd ..

call pm2 save
pause
