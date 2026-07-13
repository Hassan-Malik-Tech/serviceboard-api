# Inherited Backlog

This is a stakeholder work-item index, not a complete technical audit. The root requirements contain authoritative acceptance criteria. Status should be updated by the maintainer.

| ID | Priority | Outcome | Depends on | Status |
| --- | --- | --- | --- | --- |
| SB-101 | P1 | Align account, user, and work-order access with the approved role policy | baseline characterization | Ready |
| SB-102 | P1 | Close inactive-user and staff-provisioning authentication gaps | SB-101 | Ready |
| SB-201 | P1 | Make account and work-order filtering reliable | baseline characterization | Ready |
| SB-202 | P2 | Add bounded pagination and filtered totals | SB-201 | Ready |
| SB-301 | P1 | Enforce the work-order status workflow with durable events | transaction design | Ready |
| SB-302 | P2 | Expose authenticated work-order notes with durable events | transaction design | Ready |
| SB-401 | P2 | Return account sites and recent active work in one detail response | SB-201 | Ready |
| SB-501 | P2 | Verify query support, setup, docs, dependencies, and handoff quality | core tickets | Ready |

The maintainer should add their own audit findings as separate work items instead of silently expanding these tickets.
