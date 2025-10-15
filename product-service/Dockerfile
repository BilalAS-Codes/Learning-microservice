# Start from Node.js 18 Alpine image (small, efficient Linux with Node.js)
FROM node:18-alpine

# Set the working directory inside container to /app
WORKDIR /app

# Copy package.json and package-lock.json (if exists) to working directory
COPY package*.json ./

# Install all dependencies defined in package.json
RUN npm install

# Copy all remaining application source code to working directory
COPY . .

# Inform Docker that this container will listen on port 3002
EXPOSE 3002

# Command to start the application when container runs
CMD ["npm", "start"]