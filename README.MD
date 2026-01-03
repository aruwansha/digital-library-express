Key takeaways

Models (domain/models) = core entity types (User, Product).
Ports (domain/ports) = repo/service interfaces (what adapters implement).
DTOs (dtos/) = request/response payloads.
Types (types/) = Express-specific Request/Query/Param types.
Controllers = HTTP handlers that use a repo/service (injected).
Adapters = repo implementations (inmemory, mongoose, postgres).