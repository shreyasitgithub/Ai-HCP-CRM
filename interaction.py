from pydantic import BaseModel
from datetime import datetime


class InteractionCreate(BaseModel):

    hcp_name:str
    interaction_type:str
    notes:str



class InteractionResponse(BaseModel):

    id:int
    hcp_name:str
    interaction_type:str
    notes:str
    ai_summary:str | None
    sentiment:str | None
    next_action:str | None
    created_at:datetime


    class Config:
        from_attributes=True