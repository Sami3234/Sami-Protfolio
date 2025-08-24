@echo off
mkdir frontend\public\images 2>nul

copy "frontend\images\profile-sami.jpg" "frontend\public\images\profile-sami.jpg"
copy "frontend\images\e-comerace.png" "frontend\public\images\mern-stack-course.png"
copy "frontend\images\spici_gurden.png" "frontend\public\images\spice-garden-restaurant.png"
copy "frontend\images\project-management.jpg" "frontend\public\images\todo-app.png"
copy "frontend\images\Calculator.png" "frontend\public\images\calculator-app.png"
copy "frontend\images\Dice-game.png" "frontend\public\images\dice-game.png"
copy "frontend\images\guess number.png" "frontend\public\images\guessing-game.png"
copy "frontend\images\Findigy_game.png" "frontend\public\images\findify-game.png"
copy "frontend\images\puzzle.png" "frontend\public\images\puzzle-game.png"
copy "frontend\images\Numer_gussing.png" "frontend\public\images\number-guessing.png"
copy "frontend\images\drumkit.png" "frontend\public\images\drum-kit.png"
copy "frontend\images\snake-game.png" "frontend\public\images\snake-game.png"
copy "frontend\images\project-api.jpg" "frontend\public\images\api-project.png"
copy "frontend\images\project-ecommerce.jpg" "frontend\public\images\ecommerce-project.png"

echo Images copied successfully!
pause
