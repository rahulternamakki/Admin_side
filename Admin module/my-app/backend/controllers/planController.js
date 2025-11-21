import Plan from "../models/Plan.js";

// Add a subscription plan
export const addPlan = async (req, res) => {
  try {
    const { name, price, duration, features } = req.body;

    if (!name || !price || !duration) {
      return res.status(400).json({ message: "Name, price & duration required" });
    }

    const plan = await Plan.create({
      name,
      price,
      duration,
      features: features || []
    });

    res.status(201).json({
      message: "Plan created successfully",
      plan
    });

  } catch (error) {
    res.status(500).json({ message: "Error creating plan", error });
  }
};

// Get all plans (Admin or User)
export const getPlans = async (req, res) => {
  try {
    const plans = await Plan.find({ active: true }); 
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: "Error fetching plans", error });
  }
};

// Update plan
export const updatePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!plan) return res.status(404).json({ message: "Plan not found" });

    res.json({ message: "Plan updated", plan });

  } catch (error) {
    res.status(500).json({ message: "Error updating plan", error });
  }
};

// Delete plan (soft delete)
export const deletePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, { active: false }, { new: true });

    if (!plan) return res.status(404).json({ message: "Plan not found" });

    res.json({ message: "Plan deactivated", plan });

  } catch (error) {
    res.status(500).json({ message: "Error deleting plan", error });
  }
};
