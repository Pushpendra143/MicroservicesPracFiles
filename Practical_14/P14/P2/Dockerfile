# Base Image
FROM node:22-alpine

# Create app directory
WORKDIR /bulb

# Install app dependencies
COPY package*.json ./ 
RUN npm install

# Copy app source code
COPY . .

# Expose port
EXPOSE 3000

# Start the app
CMD ["node", "app.js"]