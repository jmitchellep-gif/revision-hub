# Added 23 Dec after ChatGPT's coverage check.
mcq("S6-51", "P1.11", 2, "A ball flies across the pitch, parallel to the goal line. A footballer heads it, and it leaves her head towards the goal at the same speed as before. What has the force from her head changed?",
    [o("Only the ball's direction", True),
     o("The ball's speed and direction", why="The ball leaves at the same speed as before, so only its direction has changed."),
     o("Only the ball's speed", why="Its speed is the same as before. It is now moving towards the goal, so its direction has changed."),
     o("Nothing, as its speed is the same", why="A force can change direction without changing speed. The ball now moves towards the goal.")],
    "A force can change an object's speed, its direction or its shape. Here the speed stays the same and the ball heads off in a new direction, so the force has changed its direction.",
    ["direction", "force"])

multi("S12-51", "P1.22", 2, "A student investigates how a long copper wire and a rubber band stretch as loads are added. Which steps are part of a good method? Choose all that apply.",
      [o("Measure the length of each before adding any load.", True),
       o("Add the loads in equal steps, measuring the length each time.", True),
       o("Wear eye protection in case the wire snaps.", True),
       o("Use a short wire so that its extension is bigger.", why="A short wire stretches less. A long wire gives an extension big enough to measure."),
       o("Measure the length only once, with the largest load.", why="One reading can't show how extension changes with force. Measure after each load."),
       o("Find the extension as the new length plus the old length.", why="Extension is the stretched length minus the original length.")],
      "Measure the original length first, then add equal loads and measure the length after each one; extension is the stretched length minus the original length. A long wire gives a measurable extension, and eye protection guards against a snapping wire.",
      ["extension", "original length"])
