# Create public/images directory if it doesn't exist
if (!(Test-Path "frontend\public\images")) {
    New-Item -ItemType Directory -Path "frontend\public\images" -Force
}

# Copy and rename images
Copy-Item "frontend\images\profile-sami.jpg" "frontend\public\images\profile-sami.jpg" -Force
Copy-Item "frontend\images\e-comerace.png" "frontend\public\images\mern-stack-course.png" -Force
Copy-Item "frontend\images\spici_gurden.png" "frontend\public\images\spice-garden-restaurant.png" -Force
Copy-Item "frontend\images\project-management.jpg" "frontend\public\images\todo-app.png" -Force
Copy-Item "frontend\images\Calculator.png" "frontend\public\images\calculator-app.png" -Force
Copy-Item "frontend\images\Dice-game.png" "frontend\public\images\dice-game.png" -Force
Copy-Item "frontend\images\guess number.png" "frontend\public\images\guessing-game.png" -Force
Copy-Item "frontend\images\Findigy_game.png" "frontend\public\images\findify-game.png" -Force
Copy-Item "frontend\images\puzzle.png" "frontend\public\images\puzzle-game.png" -Force
Copy-Item "frontend\images\Numer_gussing.png" "frontend\public\images\number-guessing.png" -Force
Copy-Item "frontend\images\drumkit.png" "frontend\public\images\drum-kit.png" -Force
Copy-Item "frontend\images\snake-game.png" "frontend\public\images\snake-game.png" -Force
Copy-Item "frontend\images\project-api.jpg" "frontend\public\images\api-project.png" -Force
Copy-Item "frontend\images\project-ecommerce.jpg" "frontend\public\images\ecommerce-project.png" -Force

Write-Host "Images renamed and copied successfully!"
