# Use official Ubuntu base image
FROM ubuntu:latest

# Update and install basic packages
RUN apt-get update && apt-get install -y \
    curl \
    vim \
    git \
    && apt-get clean

# Set working directory
WORKDIR /app

# Default command when container runs
CMD ["bash"]
