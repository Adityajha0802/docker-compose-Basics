## Manual installation
 - Install nodejs locally()
 - Clone the repo
 - Install dependencies(npm install)
 - Start the DB locally
    - docker run -e  POSTGRES_PASSWORD=mypassword -d -p 5432:5432 postgres
    - Go to neon.tech and get a DB yourself
 - Change the .env file and update your DB credentials
 - npx prisma migrate
 - npx prisma generate
 - npm run build
 - npm run start

## Docker installation
 - Install docker
 - Start postgres
    - docker run -e  POSTGRES_PASSWORD=mypassword -d -p 5432:5432 postgres
 - Build the image - `docker build -t user-app .`
 - Start the image - `docker run -p 3000:3000 user-app`

## Docker Compose installation
 - Install docker, docker-compose
 - Run `docker-compose up`
    
    