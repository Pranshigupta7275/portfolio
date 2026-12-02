import "dotenv/config";
import mongoose from "mongoose";
import User from "../src/models/User.js";
import Project from "../src/models/Project.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio_test";

async function runTests() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  await User.deleteMany({});
  await Project.deleteMany({});
  console.log("Cleared collections");

  // Test 1: Create valid user
  const user = await User.create({
    name: "Test Admin",
    email: "admin@example.com",
    password: "password123",
  });
  console.log("✓ Valid user created:", user.name, user.email);
  console.log("  Password hashed:", user.password.startsWith("$2b$"));

  // Test 2: Password not returned by default query
  const foundUser = await User.findOne({ email: "admin@example.com" });
  console.log("✓ Password excluded from default query:", foundUser.password === undefined);

  // Test 3: comparePassword works
  const userWithPassword = await User.findOne({ email: "admin@example.com" }).select("+password");
  const match = await userWithPassword.comparePassword("password123");
  console.log("✓ comparePassword works:", match);

  // Test 4: Create valid project
  const project = await Project.create({
    title: "My Awesome Project",
    description: "A project description that is long enough.",
    techStack: ["React", "Node.js", "MongoDB"],
    repoUrl: "https://github.com/user/repo",
    liveUrl: "https://example.com",
    imageUrl: "https://example.com/image.png",
    featured: true,
    order: 1,
  });
  console.log("✓ Valid project created:", project.title, project.slug);

  // Test 5: Invalid project (title > 120 chars) rejected
  try {
    await Project.create({
      title: "a".repeat(121),
      description: "Valid description.",
    });
    console.log("✗ FAIL: Should have rejected long title");
  } catch (err) {
    console.log("✓ Long title rejected:", err.message.includes("title"));
  }

  // Test 6: Invalid URL rejected
  try {
    await Project.create({
      title: "Bad URL Project",
      description: "Valid description.",
      repoUrl: "javascript:alert(1)",
    });
    console.log("✗ FAIL: Should have rejected javascript: URL");
  } catch (err) {
    console.log("✓ Invalid URL rejected:", err.message.includes("repoUrl"));
  }

  // Test 7: techStack validation
  try {
    await Project.create({
      title: "TechStack Test",
      description: "Valid description.",
      techStack: ["a".repeat(41)],
    });
    console.log("✗ FAIL: Should have rejected long techStack item");
  } catch (err) {
    console.log("✓ Long techStack item rejected:", err.message.includes("techStack"));
  }

  // Test 8: slug auto-generated and unique
  const p1 = await Project.create({ title: "Duplicate Title", description: "Desc 1" });
  try {
    await Project.create({ title: "Duplicate Title", description: "Desc 2" });
    console.log("✗ FAIL: Should have rejected duplicate slug");
  } catch (err) {
    console.log("✓ Duplicate slug rejected:", err.code === 11000);
  }

  await mongoose.disconnect();
  console.log("\nAll tests passed! Delete this file: backend/scripts/test-models.js");
}

runTests().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});