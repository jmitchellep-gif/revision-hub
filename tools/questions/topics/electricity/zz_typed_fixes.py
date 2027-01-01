# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 2-electricity-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
# tfix (qlib) puts each example into the item's tests, so test-questions.js keeps it true.
tfix("S14-03", drop_acc=["coulomb", "coulombs", "coulomb passed", "coulombs passed", "coulomb (c)"],
     why={"coulomb": "The coulomb is the unit. The definition needs the quantity: charge."})
tfix("S16-18", accept=["does not vary", "doesnt vary", "it does not vary", "it doesnt vary", "it never changes",
                       "the resistance does not change with voltage", "does not change with voltage", "it does not change with voltage"],
     reject=["the current is constant", "current is constant", "the current stays the same", "current stays constant"],
     add_rw=["increase", "steady increase"], wrong=["constant increase", "steady increase"])
tfix("S19-17", accept=["the voltage is the same but the current is split", "same voltage but the current splits",
                       "there is no difference", "no difference"],
     add_rw=["divided", "divide", "fraction", "between"],
     wrong=["the supply voltage is divided between both", "both have a fraction of the battery voltage"])
tfix("S72-03", accept=["earthing it with a wire", "earthing with a wire", "earthing it with a metal wire", "earthing the lorry with a wire"],
     reject=["connected to the ground", "connecting it to the ground", "connected to ground", "connecting to the ground"],
     why={"connected to the ground": "That repeats the question. The name for it is earthing."})
tfix("S13-19", accept=["mains alternating current", "mains ac", "mains a.c."])
tfix("S70-29", accept=["it lost electrons to the silk cloth", "lost electrons to the silk cloth", "the rod lost electrons to the silk cloth",
                       "it lost electrons to the cloth"])
tfix("S71-02", accept=["they repel and move in opposite directions", "repel and move in opposite directions",
                       "they repel and move apart"])
tfix("S72-11", accept=["petrol fumes", "kerosene fumes", "flammable vapour", "flammable vapor", "flammable fumes", "the flammable vapour",
                       "fuel vapour in the air"])

# Gemini check 31 Dec: answers about the current, not the resistance, were marked right
tfix("S16-18", accept=["stays the same and never changes", "the resistance stays the same", "the resistance is constant"],
     reject=["the current doesnt change", "the current remains constant", "current is unchanged", "the current is constant", "current stays the same", "the current stays the same", "the current does not change"],
     wrong=["the current doesnt change", "the current remains constant", "current is unchanged", "the current is constant"])

# Gemini check 1 Jan: right answers that name the silk or say "positive" were refused
tfix("S70-29", drop_rw=["silk", "cloth", "positive"],
     accept=["the glass rod lost electrons to the silk", "lost electrons onto the cloth", "lost electrons so it became positive"],
     reject=["the silk lost electrons", "silk lost electrons", "the cloth lost electrons", "the silk cloth lost electrons", "lost positive charge", "it lost positive charge",
             "the rod lost positive charge", "it lost positive electrons"],
     wrong=["the silk lost electrons", "lost positive charge", "it gained electrons from the silk", "gained positive charge"])
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S16-18", accept=["it stays the same with increasing voltage", "it stays the same as the voltage increases", "it will not change", "it will not change as the voltage changes"],
     reject=["it increases by the same each time", "it increases by the same amount each time"])
tfix("S17-14", accept=["increases", "it increases", "its resistance increases", "the resistance increases"])
