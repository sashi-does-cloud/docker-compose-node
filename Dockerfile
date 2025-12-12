FROM node:18-alpine 

WORKDIR /usr/src/main 

COPY ./package.json ./package.json 
COPY ./package-lock.json ./package-lock.json 

RUN npm install 

COPY . . 

RUN npm run db:generate

EXPOSE 3000

CMD ["npm", "run", "docker:start"]