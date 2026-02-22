# Use the official Node.js image as a base
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy the package.json and package-lock.json (if present) for dependency installation
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your application source code into the container
COPY . .

RUN chmod +x ./node_modules/.bin/vite
USER node

# Expose the port that Vite uses
EXPOSE 8080

# Start the Vite development server
CMD ["npm", "run", "dev"]


# if i make a prod stage i need to add executable permissions to tsc in node 
# RUN chmod +x ./node_modules/.bin/tsc
# RUN chown -R node:node /app
# USER node
