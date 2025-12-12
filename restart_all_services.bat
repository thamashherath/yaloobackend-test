

cd /d C:\wamp64\www\gift-card-app\backend

cd notification-service
pm2 restart dist/main.js --name notification-service --update-env
cd ..

cd transaction-service
pm2 restart dist/main.js --name transaction-service --update-env
cd ..

cd complaint-service
pm2 restart dist/main.js --name complaint-service --update-env
cd ..

cd giftcard-service
pm2 restart dist/main.js --name giftcard-service --update-env
cd ..

cd log-service
pm2 restart dist/main.js --name log-service --update-env
cd ..

cd merchant-service
pm2 restart dist/main.js --name merchant-service --update-env
cd ..

cd user-service
pm2 restart dist/main.js --name user-service --update-env
cd ..


cd admin-service
pm2 restart dist/main.js --name admin-service --update-env
cd ..

pm2 save
