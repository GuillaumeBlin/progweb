FROM node:25-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY src ./src

EXPOSE 1236

CMD ["npm", "run", "start"]