@echo off
echo Reloading services...

cd /d C:\wamp64\www\gift-card-app\backend
echo Restarting all services from: %CD%

call pm2 reload complaint-service
call pm2 reload giftcard-service
call pm2 reload log-service
call pm2 reload merchant-service
call pm2 reload notification-service
call pm2 reload transaction-service
call pm2 reload user-service
call pm2 reload admin-service

echo All services reloaded.
pause
